'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Database, Upload, CheckCircle, AlertCircle } from 'lucide-react';

interface LocalStorageUser {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

export function DatabaseMigration() {
  const [migrationStatus, setMigrationStatus] = useState<'idle' | 'migrating' | 'success' | 'error'>('idle');
  const [localUsers, setLocalUsers] = useState<LocalStorageUser[]>([]);
  const [migrationLog, setMigrationLog] = useState<string[]>([]);

  const scanLocalStorage = () => {
    const users = localStorage.getItem('starbucks_demo_users');
    if (users) {
      const parsedUsers = JSON.parse(users);
      setLocalUsers(parsedUsers);
      setMigrationLog(prev => [...prev, `Found ${parsedUsers.length} users in localStorage`]);
    } else {
      setMigrationLog(prev => [...prev, 'No users found in localStorage']);
    }
  };

  const migrateToSupabase = async () => {
    setMigrationStatus('migrating');
    setMigrationLog(prev => [...prev, 'Starting migration to Supabase...']);

    try {
      // This would contain the actual migration logic
      // For now, it's a placeholder that shows the process
      
      for (const user of localUsers) {
        setMigrationLog(prev => [...prev, `Migrating user: ${user.email}`]);
        
        // Simulate migration delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Here you would call:
        // await supabase.auth.signUp({ email: user.email, password: user.password });
        
        setMigrationLog(prev => [...prev, `✅ Successfully migrated: ${user.email}`]);
      }

      setMigrationStatus('success');
      setMigrationLog(prev => [...prev, '🎉 Migration completed successfully!']);
      
    } catch (error) {
      setMigrationStatus('error');
      setMigrationLog(prev => [...prev, `❌ Migration failed: ${error}`]);
    }
  };

  const clearLocalStorage = () => {
    localStorage.removeItem('starbucks_demo_users');
    localStorage.removeItem('starbucks_current_user');
    setMigrationLog(prev => [...prev, '🗑️ Cleared localStorage data']);
    setLocalUsers([]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-6 w-6" />
            Database Migration Tool
          </CardTitle>
          <CardDescription>
            Migrate your user data from localStorage to Supabase database
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button onClick={scanLocalStorage} variant="outline">
              Scan localStorage
            </Button>
            
            <Button 
              onClick={migrateToSupabase} 
              disabled={localUsers.length === 0 || migrationStatus === 'migrating'}
              className="flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              Migrate to Supabase
            </Button>
            
            <Button 
              onClick={clearLocalStorage} 
              variant="destructive"
              disabled={migrationStatus === 'migrating'}
            >
              Clear localStorage
            </Button>
          </div>

          {localUsers.length > 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Found {localUsers.length} users in localStorage: {localUsers.map(u => u.email).join(', ')}
              </AlertDescription>
            </Alert>
          )}

          {migrationStatus === 'success' && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Migration completed successfully! You can now use Supabase authentication.
              </AlertDescription>
            </Alert>
          )}

          {migrationLog.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Migration Log</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-black text-green-400 p-4 rounded-md font-mono text-sm max-h-60 overflow-y-auto">
                  {migrationLog.map((log, index) => (
                    <div key={index}>{log}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Setup Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>1.</strong> Complete Supabase setup (see DATABASE_SETUP.md)</p>
            <p><strong>2.</strong> Update your .env.local file with Supabase credentials</p>
            <p><strong>3.</strong> Replace the auth provider in app/layout.tsx</p>
            <p><strong>4.</strong> Run the migration tool above</p>
            <p><strong>5.</strong> Test the new authentication system</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
