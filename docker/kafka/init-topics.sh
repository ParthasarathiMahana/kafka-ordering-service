#!/bin/bash

echo "Creating Kafka topics..."

kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic orders.created \
  --partitions 3 \
  --replication-factor 1

kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic orders.validated \
  --partitions 3 \
  --replication-factor 1

kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic orders.paid \
  --partitions 3 \
  --replication-factor 1

kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic orders.failed \
  --partitions 3 \
  --replication-factor 1

# Compacted topic (VERY IMPORTANT)
kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic user.profile \
  --partitions 1 \
  --replication-factor 1 \
  --config cleanup.policy=compact

# Analytics topic with short retention
kafka-topics --bootstrap-server kafka:29092 \
  --create \
  --topic metrics.stream \
  --partitions 3 \
  --replication-factor 1 \
  --config retention.ms=86400000

echo "Kafka topics created successfully."
