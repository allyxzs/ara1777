.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1777 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1777 demo
grafico:
	./bin/ara1777 grafico assets/grafico.svg
serve:
	./bin/ara1777 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1777 grafico /tmp/ara1777-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1777-grafico-check.svg
	./bin/ara1777 demo > /dev/null
	./bin/ara1777 analyze exemplo/trechos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
