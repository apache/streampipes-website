---
id: go-client
title: First Steps with the Go Client
sidebar_label: First Steps
description: "Check your Go version, prepare a StreamPipes instance and install the Go client in a new module."
---

<!--
  ~ Licensed to the Apache Software Foundation (ASF) under one or more
  ~ contributor license agreements.  See the NOTICE file distributed with
  ~ this work for additional information regarding copyright ownership.
  ~ The ASF licenses this file to You under the Apache License, Version 2.0
  ~ (the "License"); you may not use this file except in compliance with
  ~ the License.  You may obtain a copy of the License at
  ~
  ~    http://www.apache.org/licenses/LICENSE-2.0
  ~
  ~ Unless required by applicable law or agreed to in writing, software
  ~ distributed under the License is distributed on an "AS IS" BASIS,
  ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  ~ See the License for the specific language governing permissions and
  ~ limitations under the License.
  ~
  -->

In the [Quickstart](04_go-client-quickstart.md), you will read a dataset from StreamPipes and print its events in a Go program.
First, prepare your local environment.

## 1. Check your Go version

Run this command in a terminal.

```bash
go version
```

You need **Go 1.25 or later**. If you need to install or update Go, follow the [Go installation guide](https://go.dev/doc/install).

## 2. Open StreamPipes

Open your running StreamPipes instance. If you need one, follow the [StreamPipes Quick Start Guide](02_quick-start-guide.md) to start the local demo.

- **Server address** — The default local installation uses `http://localhost:80`. If you mapped another host port, use that port instead.
- **Dataset** — Open **Datasets**, choose a small dataset with text values and copy its name. The example uses `machine-log`.

The Go client requires an HTTP address with an explicit port. It adds the backend path itself and does not support HTTPS or port 443. Run this example locally.

## 3. Install the Go client

Open an empty directory for your example. Create a Go module and add the client from the StreamPipes 0.99.0 release commit.

```bash
go mod init example.com/streampipes-quickstart
go get github.com/apache/streampipes/streampipes-client-go/streampipes@56e91c0c4703
```

Go records the dependency in `go.mod`. Keep this directory open for the [Go Client Quickstart](04_go-client-quickstart.md).
