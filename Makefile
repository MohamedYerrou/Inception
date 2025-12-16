all: up

up:
	@mkdir -p /home/myerrou/data/wordpress /home/myerrou/data/mariadb
	@docker compose -f srcs/docker-compose.yml up -d

down:
	@docker compose -f srcs/docker-compose.yml down

stop:
	@docker compose -f srcs/docker-compose.yml stop

start:
	@docker compose -f srcs/docker-compose.yml start

clean: down
	@docker system prune -af

fclean: clean
	@docker volume rm $$(docker volume ls -q) 2>/dev/null || true
	@sudo rm -rf /home/myerrou/data/wordpress /home/myerrou/data/mariadb

re: fclean all

build:
	@docker compose -f srcs/docker-compose.yml build --parallel

logs:
	@docker compose -f srcs/docker-compose.yml logs -f

.PHONY: all up down stop start clean fclean re logs build
