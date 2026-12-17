import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'tests',
  testMatch:'**/*.spec.ts',
  use:{baseURL:'http://localhost:3100'},
  webServer:{
    command:'npm run start -- --hostname localhost --port 3100',
    url:'http://localhost:3100',
    env:{APP_MODE:'demo',DATA_BACKEND:'fixture',APP_BASE_URL:'http://localhost:3100',LIVE_DEPLOYMENT_APPROVED:'false'},
  },
});
