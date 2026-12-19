# Hestia nginx template — HTTP. Installed by install-template.sh; do not edit in place.
# __LISTEN_PORT__ is substituted with the port variable for this server's mode
# (%proxy_port% when nginx fronts Apache, %web_port% when nginx is standalone).

server {
    listen      %ip%:__LISTEN_PORT__;
    server_name %domain_idn% %alias_idn%;
    root        %docroot%;
    index       index.html;

    access_log  /var/log/nginx/domains/%domain%.log combined;
    access_log  /var/log/nginx/domains/%domain%.bytes bytes;
    error_log   /var/log/nginx/domains/%domain%.error.log error;

    include %home%/%user%/conf/web/%domain%/nginx.forcessl.conf*;

    location ~ /\.(?!well-known\/) {
        deny all;
        return 404;
    }

    # Certificate challenges are answered by Hestia's regex include at the bottom of this
    # server block (nginx.conf_letsencrypt -> return 200 "<token>..."). Do NOT add a
    # `location ^~ /.well-known/acme-challenge/` block here: a `^~` prefix location overrides
    # the regex include and makes Let's Encrypt issuance/renewal fail with 404.

    location / {
        proxy_pass http://127.0.0.1:__APP_PORT__;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
    }

    location /error/ {
        alias %home%/%user%/web/%domain%/document_errors/;
    }

    include %home%/%user%/conf/web/%domain%/nginx.conf_*;
}
