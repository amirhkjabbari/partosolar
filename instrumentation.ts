export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { preload } = await import("./lib/fs");
      await preload();
    } catch (e) {}
  }
}
