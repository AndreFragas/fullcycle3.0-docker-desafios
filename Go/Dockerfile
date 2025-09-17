FROM golang:1.22-alpine AS builder

WORKDIR /app

COPY main.go .

RUN go env -w GO111MODULE=off && go build -ldflags="-s -w" -o fullcycle

FROM scratch

COPY --from=builder /app/fullcycle /fullcycle

ENTRYPOINT ["/fullcycle"]
