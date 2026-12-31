---
id: go-client-quickstart
slug: /go-client/quickstart
title: Go Client Quickstart
sidebar_label: Quickstart
description: "Configure the StreamPipes Go client with an API key, connect to your local instance and print the events in a dataset."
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

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This example reads one dataset and prints its events. Start in the Go module you created in [First Steps](04_go-client.md).

## 1. Create an API key

In StreamPipes, open **Profile → API**, enter a key name and select **Create new API key**.
Copy the key before leaving the page. Use the email address of the account that created it.

Set the following variables in your terminal. Replace `you@example.org` with your email and paste the key when prompted.

<Tabs>
<TabItem value="bash" label="Bash">

```bash
export SP_USER='you@example.org'
read -r -s -p 'StreamPipes API key: ' SP_API_KEY
echo
export SP_API_KEY
```

</TabItem>
<TabItem value="powershell" label="PowerShell 7.1+">

```powershell
$env:SP_USER = 'you@example.org'
$env:SP_API_KEY = Read-Host 'StreamPipes API key' -MaskInput
```

</TabItem>
</Tabs>

## 2. Configure the client and read a dataset

Save this complete program as `main.go`. Change `Url` if your instance uses a different local port.

```go
package main

import (
	"log"
	"os"

	"github.com/apache/streampipes/streampipes-client-go/streampipes"
	"github.com/apache/streampipes/streampipes-client-go/streampipes/config"
)

func main() {
	if len(os.Args) != 2 {
		log.Fatal("Usage: go run . <dataset-name>")
	}

	clientConfig := config.StreamPipesClientConfig{
		Url: "http://localhost:80",
		Credential: config.StreamPipesApiKeyCredentials{
			UserName: os.Getenv("SP_USER"),
			ApiKey:   os.Getenv("SP_API_KEY"),
		},
	}

	streamPipesClient, err := streampipes.NewStreamPipesClient(clientConfig)
	if err != nil {
		log.Fatal(err)
	}

	datasetName := os.Args[1]
	dataSeries, err := streamPipesClient.Datasets().GetSingleDataSeries(datasetName)
	if err != nil {
		log.Fatal(err)
	}
	dataSeries.Print()
}
```

## 3. Run the program

In the same terminal, replace `machine-log` with the name you copied from **Datasets**.
Keep the quotes if the name contains spaces.

```bash
go run . "machine-log"
```

For a machine log with a timestamp, a station name and a state, the printed rows might look like this.

```text
2024-02-23T13:37:09.052Z   station-1   running
2024-02-23T13:37:26.044Z   station-1   idle
2024-02-23T13:37:29.007Z   station-1   running
```

Compare the rows with the preview in **Datasets**. If the client reports that the series has no data, check whether the dataset contains events.

:::note
`GetSingleDataSeries` loads the full response. Use a small dataset with string values for this example.
The Go client models rows as `[][]string`, so numeric values can cause a decoding error.
:::

Next, [inspect adapters and pipelines](04_go-client-management.md) or look up a method in the [Go API reference](04_go-client-reference.md).
