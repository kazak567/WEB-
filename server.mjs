// Сервер для Render: один процесс отдаёт и сайт, и данные
import jsonServer from 'json-server';
import path from 'node:path';

const site = 'dist/bookshelf/browser';
const server = jsonServer.create();

server.use(jsonServer.defaults({ static: site })); // файлы собранного Angular
server.use('/api', jsonServer.router('db.json')); // запросы к данным
// Любой другой адрес (например /system/shelf после F5) отдаёт index.html
server.use((req, res) => res.sendFile(path.resolve(site, 'index.html')));

const port = process.env.PORT || 3000; // порт назначает Render
server.listen(port, '0.0.0.0', () => console.log(`Сайт запущен, порт ${port}`));
