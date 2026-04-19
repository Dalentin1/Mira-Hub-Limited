const prismaConfig = {
  databases: {
    db: process.env.DATABASE_URL,
  },
};

export default prismaConfig;
