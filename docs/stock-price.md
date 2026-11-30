# Stock prices

`StockPrice` brings a price, signed return, and compact horizon chart into a sentence or watchlist. Import it from `tasty-text` or `tasty-text/mdx`; it is also included in `tastyComponents`.

```mdx
<StockPrice symbol="MSFT" prices={[531.7083,533.69,534.75,533.98,534.64,535.67,535.1]} />
```

Pass chronological positive `prices`, optionally matching `labels` for dates or times. Returns default to the first sample; supply `baseline={previousClose}` for returns against yesterday’s close. `currency` defaults to `USD`. `scale="fibonacci"` uses the original Frankie band thresholds; the default uses four equal bands. Set the same `max` (absolute return in percentage points) across multiple quotes to compare their shading. Otherwise each chart scales to its own range.

Hover over the strip or focus it and use the arrow keys, Home, and End to inspect observations. Escape restores the latest price. Green bands rise from the bottom and red bands descend from the top; darker layers indicate larger returns. Samples use equal trading-time spacing. In the default freeze mode, supplied `prices` render without fetching. The example above is an archived hourly snapshot from 9 October 2026, not a live quote.


Stock prices default to **freeze**: saved prices never refetch when someone reads the document. To capture a quote in the playground, write:

```mdx
<StockPrice symbol="MSFT" mode="freeze" />
```

Choose **冻结行情到 MDX** in the editor. It inserts `prices`, `labels`, `baseline`, `currency`, and `asOf` into that component. Copy the resulting MDX to keep the snapshot permanently. `asOf` records the market observation time, which may precede writing time during market closures or provider delays. Existing snapshots are left untouched; remove their saved data props to capture again. A pending freeze component shows “snapshot needed” and never fetches in a reader. Literal ticker props and self-closing tags are required for the editor capture action.

For updating quotes, explicitly opt in:

```mdx
<StockPrice symbol="MSFT" mode="live" />
```

Live mode fetches on mount and refreshes every 60 seconds. It shows the selected history (one month by default), its latest observation timestamp, and the return over that range. Live data takes precedence over saved prices; switch back to freeze to show the saved snapshot again. Loading and retry states are built in. `endpoint` defaults to `/api/stock-price`.

React authors can call `fetchStockQuote(symbol)` from `tasty-text` or `tasty-text/mdx` at writing time, persist the returned object, and pass it as props: `<StockPrice symbol="MSFT" {...savedQuote} />`.

The demo's Vite development and preview servers include the endpoint. For a deployed application, mount `stockPriceHandler` from `tasty-text/server/stock-price` at `/api/stock-price` in your Node server (or call `fetchStockPrice(symbol)` from a framework route). A static-only deployment can display frozen quotes without a backend; capturing new quotes and live mode need one. The adapter uses the same unauthenticated Yahoo chart endpoint as Frankie Stocks, caches responses for 60 seconds, and requires no API key. This unofficial endpoint has no availability guarantee. Its five-minute chart samples and the component's polling are not a streaming tick feed. If you switch to a keyed provider, keep credentials on the server.

Stock history presets work in both modes:

```mdx
<StockPrice symbol="MSFT" mode="freeze" range="1mo" />
<StockPrice symbol="MSFT" mode="live" range="5d" />
```

| `range` | History | Sampling |
| --- | --- | --- |
| `1d` | Latest trading session | 5 minutes |
| `5d` | Five trading days | 30 minutes |
| `1mo` (default) | One month | 1 hour |
| `3mo` | Three months | Daily |
| `6mo` | Six months | Daily |
| `ytd` | Year to date | Daily |
| `1y` | One year | Daily |
| `5y` | Five years | Weekly |
| `max` | All available history | Monthly |

`1d` returns compare with the previous close; longer ranges compare with the first available sample in the requested period. Changing `range` refreshes live data. For freeze mode, select the range **before capturing**; changing it on an existing snapshot does not rewrite or resample saved prices. Remove the saved quote props and capture again to change that snapshot's period. The helper accepts the same preset as its fourth argument: `fetchStockQuote(symbol, endpoint, signal, range)`. The server helper accepts `fetchStockPrice(symbol, range)`.


Set `width` to size only the inline chart, leaving the ticker and quote text unchanged. It defaults to `"5em"`; CSS lengths or pixel numbers are accepted.

```mdx
<StockPrice symbol="MSFT" mode="live" range="1mo" width="8em" />
<StockPrice symbol="AAPL" mode="live" range="5d" width={120} />
```


Choose the stock chart idiom independently of range or mode:

```mdx
<StockPrice symbol="MSFT" mode="live" range="1mo" idiom="sparkline" width="6em" />
<StockPrice symbol="MSFT" mode="live" range="1mo" idiom="horizon" width="6em" />
```

`horizon` (default) folds returns into colored bands. `sparkline` draws the price history with a dashed reference line at the return baseline: previous close for `1d`, first sample for longer fetched ranges, or your saved `baseline` for frozen data. The reference is always included in the chart domain. Both idioms support the same pointer and keyboard inspection, and work with frozen snapshots. `scale` and `max` apply only to the horizon bands.

Micro `Line` and `Bar` examples use time series or values with a meaningful ordinal order. Their compact shapes communicate progression; do not use them for unordered categories such as products or countries. Use a labelled table or full chart for those comparisons.

[Back to Tasty Text](../README.md)
