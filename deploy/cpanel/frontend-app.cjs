// Passenger startup file for the Next.js standalone build on Yegara cPanel.
// Cap thread pools before anything loads: CloudLinux counts threads against
// NPROC (limit 100) and the host reports 32 cores.
process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE || "2";
process.env.TOKIO_WORKER_THREADS = process.env.TOKIO_WORKER_THREADS || "2";
// Passenger/LiteSpeed sets HOSTNAME to the machine name; Next would bind to it.
delete process.env.HOSTNAME;
require("./frontend/server.js");
