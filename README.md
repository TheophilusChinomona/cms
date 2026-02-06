# Black Eagle Group Headless CMS (Strapi) - cPanel Deployment

This is a self-hosted Strapi CMS configured for cPanel Node.js deployment.

## Deployment Options for cPanel

### Option 1: cPanel Node.js Selector (Recommended)

If your cPanel host supports Node.js applications:

1. **Upload to cPanel**
   ```bash
   # Compress the cms folder
   tar -czvf cms.tar.gz cms/
   
   # Upload via cPanel File Manager or FTP
   # Extract to public_html/cms or a subdirectory
   ```

2. **Set up Node.js App in cPanel**
   - Go to **Setup Node.js App** in cPanel
   - Create a new application:
     - **Application Mode:** Production
     - **Node.js Version:** 18.x or 20.x
     - **Application Root:** `public_html/cms` or your chosen path
     - **Application URL:** Your CMS URL (e.g., yourdomain.com/cms)
     - **Application Startup File:** `server.js`
   - Save and start the app

3. **Install Dependencies**
   - In cPanel Node.js app, click **Run NPM Install**
   - Or SSH into your hosting and run:
     ```bash
     cd public_html/cms
     npm install
     ```

4. **Build Admin Panel**
   - SSH into your hosting:
     ```bash
     cd public_html/cms
     npm run build
     ```

5. **Access Admin Panel**
   - Visit `https://your-domain.com/cms/admin`
   - Create your admin account

### Option 2: Subdomain Deployment

Deploy Strapi on a separate subdomain:

1. Create subdomain `cms.yourdomain.com` in cPanel
2. Point document root to `public_html/cms/public`
3. Set up Node.js app as above
4. Update `CMS_API_URL` in frontend `.env`

## Content Types

| Type | Description |
|------|-------------|
| **Services** | Business services (security, property, business, vehicle) |
| **Clients** | Client companies and organizations |
| **Blog Posts** | News articles and blog entries |
| **Events** | Golf events and corporate gatherings |
| **Strategic Partners** | Partner companies |
| **Team Members** | Staff and team information |
| **Pages** | Static pages with content blocks |
| **Gallery Images** | Event photos and gallery items |

## Frontend Integration

### Environment Variables

Add to your React app's `.env` file:

```env
REACT_APP_CMS_API_URL=https://your-domain.com/cms
REACT_APP_CMS_API_TOKEN=your-api-token
```

### Creating API Tokens

1. Log into Strapi Admin
2. Go to **Settings** > **API Tokens**
3. Click **Create new API Token**
4. Set type to `Full Access` or customize
5. Copy and save the token securely

### Using the API Service

```javascript
import { servicesAPI, clientsAPI } from './services/api';

// Fetch all services
const { data } = await servicesAPI.getAll();

// Fetch by category
const securityServices = await servicesAPI.getByCategory('security');

// Get media URL
const imageUrl = getMediaUrl(service.image);
```

### Using React Hooks

```javascript
import { useServices, useFeaturedServices } from './hooks/useCMS';

const { data: services, loading } = useServices();
const { data: featured } = useFeaturedServices();
```

## API Endpoints

```
GET    /api/services           - List all services
GET    /api/services/:id       - Get single service
GET    /api/clients            - List all clients
GET    /api/blog-posts         - List blog posts
GET    /api/events             - List events
GET    /api/strategic-partners - List partners
GET    /api/team-members       - List team members
GET    /api/pages              - List pages
GET    /api/gallery-images     - List gallery images
```

### Populate Relations

Include related data in responses:

```
/api/services?populate=*
/api/services?populate=image
```

### Filter Examples

```
/api/services?filters[category][$eq]=security
/api/services?filters[featured][$eq]=true
/api/blog-posts?sort=date:desc&pagination[limit]=10
```

## File Structure

```
cms/
├── config/
│   ├── admin/
│   │   └── admin.ts        # Admin configuration
│   ├── database.js         # Database configuration
│   └── server.js           # Server configuration
├── src/
│   ├── api/
│   │   ├── service/        # Service content type
│   │   ├── client/         # Client content type
│   │   ├── blog-post/      # Blog post content type
│   │   ├── event/          # Event content type
│   │   ├── strategic-partner/
│   │   ├── team-member/
│   │   ├── page/
│   │   └── gallery-image/
│   └── components/         # Page components
├── data/                   # SQLite database will be here
├── public/                 # Public uploads
├── .env                    # Environment variables
├── server.js               # Entry point for cPanel
├── package.json
└── README.md
```

## React App .htaccess

The React app's `.htaccess` handles routing:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
```

## Troubleshooting

### App Won't Start

```bash
# Check Node.js version (must be 18.x or 20.x)
node --version

# Check dependencies
npm install

# Check logs
npm run start
```

### 403 Forbidden on API

- Ensure content is published (not draft)
- Check API token permissions
- Verify Authorization header is sent

### Images Not Loading

- Check public/uploads folder exists
- Verify file permissions (755 for folders, 644 for files)
- Check Strapi upload provider configuration

### Database Issues

For SQLite:
- Ensure `data` folder exists and is writable
- Database file: `data/.db`

## Production Checklist

- [ ] Set strong JWT secrets
- [ ] Use PostgreSQL instead of SQLite (if available)
- [ ] Configure SSL certificate
- [ ] Set up automated backups
- [ ] Configure webhook for content changes
- [ ] Test API endpoints
- [ ] Update frontend environment variables

## Data Migration

To import existing JSON data:

1. Upload data files to the server
2. Install migration dependencies:
   ```bash
   npm install node-fetch
   ```
3. Run migration:
   ```bash
   node migrate-data.js
   ```

## Support

- Strapi Docs: https://docs.strapi.io
- Strapi Discord: https://discord.strapi.io
