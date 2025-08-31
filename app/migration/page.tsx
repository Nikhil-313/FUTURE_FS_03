import { DatabaseMigration } from '@/components/database-migration';

export default function MigrationPage() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Database Migration</h1>
          <p className="text-xl text-muted-foreground">
            Upgrade from localStorage to Supabase database
          </p>
        </div>
        
        <DatabaseMigration />
      </div>
    </div>
  );
}
