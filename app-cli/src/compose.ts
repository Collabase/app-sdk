export type ComposeOptions = {
    port: number;
    image: string;
    /** The compose project name; one per app folder, so two dev instances never share containers or volumes. */
    projectName: string;
    /** Env file with the license key and the generated secrets; the file text never reaches the compose text. */
    licensePath: string;
};

/** The compose file of the dev instance: values come from the options and the env file, never from literals. */
export function renderCompose(options: ComposeOptions): string {
    return `name: ${options.projectName}

services:
  collabase:
    image: ${options.image}
    restart: unless-stopped
    env_file:
      - ${options.licensePath}
    environment:
      COLLABASE_DEV_MODE: "true"
      FEATURE_FLAG_OVERRIDES: "APP_PLATFORM=true"
      DATABASE_URL: postgresql://collabase:\${POSTGRES_PASSWORD}@postgres:5432/collabase?schema=public
      REDIS_URL: redis://redis:6379
      NEXTAUTH_URL: http://localhost:${options.port}
      SANDBOX_URL: http://sandbox:8100
      ENGINE_API_URL: http://collabase:3000/
      AUTH_TRUST_HOST: "true"
    ports:
      - "${options.port}:3000"
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
  sandbox:
    image: ghcr.io/collabase/collabase-sandbox:latest
    restart: unless-stopped
    env_file:
      - ${options.licensePath}
    environment:
      ENGINE_API_URL: http://collabase:3000/
  postgres:
    image: pgvector/pgvector:pg16
    restart: unless-stopped
    environment:
      POSTGRES_USER: collabase
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
      POSTGRES_DB: collabase
    volumes:
      - dev_pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U collabase"]
      interval: 5s
      timeout: 5s
      retries: 10
  redis:
    image: redis:7-alpine
    restart: unless-stopped

volumes:
  dev_pgdata:
`;
}

/** `collabase-dev-<folder name>` limited to what compose accepts: lowercase letters, digits, hyphen and underscore. */
export function composeProjectName(dir: string): string {
    const folder = dir.split(/[\\/]/).filter(Boolean).pop() ?? "app";
    const slug = folder
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return `collabase-dev-${slug === "" ? "app" : slug}`;
}
