// Passenger startup file for the ESM Express backend on Yegara cPanel.
// Cap thread pools before Prisma loads (NPROC counts threads; host reports 32 cores).
process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE || "2";
process.env.TOKIO_WORKER_THREADS = process.env.TOKIO_WORKER_THREADS || "2";
import("./dist/server.js").catch((err) => {
  console.error(err);
  process.exit(1);
});
