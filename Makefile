install:
	@command -v uv >/dev/null 2>&1 || { \
		echo "🚀 Installing uv..."; \
		curl -LsSf https://astral.sh/uv/0.6.12/install.sh | sh; \
		source $$HOME/.local/bin/env; \
	}
	@echo "🔧 Syncing Python and frontend dependencies..."
	cd app && uv sync && cd .. && npm --prefix frontend install && npm --prefix widget install

dev:
	make dev-backend & make dev-frontend & make dev-widget

dev-backend:
	cd app && uv run adk api_server naija-tax --allow_origins="*"

dev-frontend:
	npm --prefix frontend run dev

dev-widget:
	npm --prefix widget run dev -- --port 8500 --host

build-sdk:
	npm --prefix widget run build

playground:
	cd app &&  uv run adk web --port 8501