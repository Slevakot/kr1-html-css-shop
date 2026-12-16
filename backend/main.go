package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

const ordersFile = "data/orders.json"

type orderItem struct {
	ProductID string  `json:"productId"`
	Name      string  `json:"name"`
	Quantity  int     `json:"quantity"`
	UnitPrice float64 `json:"unitPrice"`
}

type order struct {
	ID            int         `json:"id"`
	Items         []orderItem `json:"items"`
	Delivery      string      `json:"delivery"`
	DeliveryPrice float64     `json:"deliveryPrice"`
	Total         float64     `json:"total"`
	Status        string      `json:"status"`
	CreatedAt     time.Time   `json:"createdAt"`
}

type orderStore struct {
	mu     sync.Mutex
	orders []order
}

func (s *orderStore) load() error {
	data, err := os.ReadFile(ordersFile)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	if err := json.Unmarshal(data, &s.orders); err != nil {
		return fmt.Errorf("read orders: %w", err)
	}
	return nil
}

func (s *orderStore) list() []order {
	s.mu.Lock()
	defer s.mu.Unlock()

	result := make([]order, len(s.orders))
	copy(result, s.orders)
	return result
}

func (s *orderStore) add(newOrder order) (order, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	newOrder.ID = nextOrderID(s.orders)
	newOrder.Status = "В пути"
	newOrder.CreatedAt = time.Now().UTC()
	s.orders = append(s.orders, newOrder)

	if err := saveOrders(s.orders); err != nil {
		s.orders = s.orders[:len(s.orders)-1]
		return order{}, err
	}
	return newOrder, nil
}

func nextOrderID(orders []order) int {
	maxID := 10248
	for _, current := range orders {
		if current.ID > maxID {
			maxID = current.ID
		}
	}
	return maxID + 1
}

func saveOrders(orders []order) error {
	if err := os.MkdirAll(filepath.Dir(ordersFile), 0o755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(orders, "", "  ")
	if err != nil {
		return err
	}
	tempPath := ordersFile + ".tmp"
	if err := os.WriteFile(tempPath, data, 0o644); err != nil {
		return err
	}
	return os.Rename(tempPath, ordersFile)
}

func main() {
	store := &orderStore{}
	if err := store.load(); err != nil {
		log.Fatalf("Не удалось загрузить заказы: %v", err)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/orders", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			writeJSON(w, http.StatusOK, store.list())
		case http.MethodPost:
			createOrder(w, r, store)
		default:
			w.Header().Set("Allow", "GET, POST")
			writeError(w, http.StatusMethodNotAllowed, "Метод не поддерживается")
		}
	})

	server := &http.Server{
		Addr:              "127.0.0.1:8080",
		Handler:           requestLogger(mux),
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Printf("Сервер заказов запущен: http://%s", server.Addr)
	log.Fatal(server.ListenAndServe())
}

func createOrder(w http.ResponseWriter, r *http.Request, store *orderStore) {
	defer r.Body.Close()
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
	decoder.DisallowUnknownFields()

	var input struct {
		Items         []orderItem `json:"items"`
		Delivery      string      `json:"delivery"`
		DeliveryPrice float64     `json:"deliveryPrice"`
	}
	if err := decoder.Decode(&input); err != nil {
		writeError(w, http.StatusBadRequest, "Некорректные данные заказа")
		return
	}
	if len(input.Items) == 0 || strings.TrimSpace(input.Delivery) == "" || input.DeliveryPrice < 0 {
		writeError(w, http.StatusBadRequest, "В заказе должны быть товары и способ получения")
		return
	}

	total := input.DeliveryPrice
	for _, item := range input.Items {
		if strings.TrimSpace(item.ProductID) == "" || strings.TrimSpace(item.Name) == "" || item.Quantity < 1 || item.UnitPrice < 0 {
			writeError(w, http.StatusBadRequest, "Проверьте товары и их количество")
			return
		}
		total += item.UnitPrice * float64(item.Quantity)
	}

	created, err := store.add(order{
		Items:         input.Items,
		Delivery:      input.Delivery,
		DeliveryPrice: input.DeliveryPrice,
		Total:         total,
	})
	if err != nil {
		log.Printf("Не удалось сохранить заказ: %v", err)
		writeError(w, http.StatusInternalServerError, "Не удалось сохранить заказ")
		return
	}
	log.Printf("Создан заказ №%d: %d товарных позиций, итого %.2f ₽", created.ID, len(created.Items), created.Total)
	writeJSON(w, http.StatusCreated, created)
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		log.Printf("Не удалось отправить JSON-ответ: %v", err)
	}
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}

type responseRecorder struct {
	http.ResponseWriter
	status int
}

func (w *responseRecorder) WriteHeader(status int) {
	w.status = status
	w.ResponseWriter.WriteHeader(status)
}

func requestLogger(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		started := time.Now()
		recorder := &responseRecorder{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(recorder, r)
		log.Printf("HTTP %s %s -> %d (%s)", r.Method, r.URL.RequestURI(), recorder.status, time.Since(started).Round(time.Millisecond))
	})
}
