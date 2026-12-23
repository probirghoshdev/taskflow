import { db } from './db';

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>('SELECT NOW() as now');
    console.log('database connection successful');
    console.log(result.rows[0]?.now);
  } catch (error) {
    console.error('database connection failed', error);
    process.exit(1);
  } finally {
    await db.$client.end();
  }
};

main();
