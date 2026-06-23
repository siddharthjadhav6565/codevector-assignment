Query Performance: Built with composite indexing (updated_at DESC, id DESC and category, updated_at DESC, id DESC) and achieves ~0.11ms indexed query execution for latest-product retrieval.

API Performance: Built using cursor-based pagination and indexed lookups, returning 50-product pages in a few milliseconds while avoiding expensive OFFSET scans and maintaining consistency during concurrent updates.

**GET /** → `{ "status": "ok" }`

**GET /health** → `{ "status": "healthy", "database": "connected" }`

**GET /products?limit=50** → `{ "snapshot_time":"...", "next_cursor":{...}, "count":50, "products":[...] }`

**GET /products?category=Books&limit=50** → Returns filtered products with pagination metadata.

**GET /products?snapshot_time=<timestamp>&cursor_updated_at=<timestamp>&cursor_id=<id>** → Returns the next page from the same browsing snapshot.

**POST /debug/insert-50** *(demo/testing only)* → `{ "inserted": 50 }`
