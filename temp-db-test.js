const fs = require('fs');
const { execSync } = require('child_process');
const sql = 'SELECT now();\n';
fs.writeFileSync('query.sql', sql, 'utf8');
try {
  const out = execSync('npx prisma db execute --url "postgresql://neondb_owner:npg_zL3NqKnjoc2B@18.138.49.39:5432/neondb?sslmode=require&channel_binding=prefer" --file query.sql', { encoding: 'utf8', stdio: 'pipe' });
  console.log(out);
} catch (err) {
  console.error('EXEC_ERROR:', err.stderr ? err.stderr.toString() : err.message);
}
fs.unlinkSync('query.sql');
