import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import mysql from 'mysql2/promise';
import { drizzle as drizzleMysql, type MySql2Database } from 'drizzle-orm/mysql2';
import { env } from '../config/env.js';
import * as pgSchema from './schema.js';
import * as mysqlSchema from './schema.mysql.js';

let cachedPg: NeonHttpDatabase<typeof pgSchema> | null = null;
let cachedMysql: MySql2Database<typeof mysqlSchema> | null = null;

export const isMysqlDatabase = () => env.DATABASE_URL.startsWith('mysql://');

export const getPgDb = (): NeonHttpDatabase<typeof pgSchema> => {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!cachedPg) {
    const sql = neon(env.DATABASE_URL);
    cachedPg = drizzleNeon(sql, { schema: pgSchema });
  }
  return cachedPg;
};

export const getMysqlDb = (): MySql2Database<typeof mysqlSchema> => {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!cachedMysql) {
    const uri = env.DATABASE_URL.includes('allowPublicKeyRetrieval')
      ? env.DATABASE_URL
      : `${env.DATABASE_URL}${env.DATABASE_URL.includes('?') ? '&' : '?'}allowPublicKeyRetrieval=true`;
    const pool = mysql.createPool(uri);
    cachedMysql = drizzleMysql(pool, { schema: mysqlSchema, mode: 'default' });
  }
  return cachedMysql;
};

export { pgSchema, mysqlSchema };
