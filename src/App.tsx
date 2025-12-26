import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, Server } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'

// Example interface for a user
interface User {
  id: number;
  name: string;
}

// Example fetch function
const fetchUsers = async (): Promise<User[]> => {
  // This URL is just a placeholder to demonstrate using the api instance
  // Since api base url is example.com, this will likely fail 404 or CORS in a real run without a real backend
  // But it shows the setup.
  // We'll mock it or just use a placeholder to catch the error.
  try {
     const response = await api.get('/users');
     return response.data;
  } catch (error) {
     // Return empty array for demo purposes if it fails
     console.error("Fetch failed", error);
     return [];
  }
}

function App() {
  const [count, setCount] = useState(0)

  const { data: users, isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            React Starter
          </CardTitle>
          <CardDescription>
            Vite + React + TS + Tailwind + Shadcn + Query
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
             <div className="text-sm text-muted-foreground">
                Base URL: <code className="bg-muted p-1 rounded">{import.meta.env.VITE_API_BASE_URL}</code>
             </div>

             <div className="border rounded p-4">
               <h3 className="font-semibold mb-2 flex items-center gap-2">
                 <Server className="h-4 w-4" />
                 Query Status
               </h3>
               {isLoading && <p className="text-sm">Loading users...</p>}
               {isError && <p className="text-sm text-destructive">Error fetching users (Expected if no API)</p>}
               {users && <p className="text-sm">Users fetched: {users.length}</p>}
             </div>

             <div className="flex justify-center">
                <Button onClick={() => setCount((count) => count + 1)}>
                  Count is {count}
                </Button>
             </div>
          </div>
        </CardContent>
        <CardFooter className="text-xs text-muted-foreground justify-center">
          Built with ❤️ by Jules
        </CardFooter>
      </Card>
    </div>
  )
}

export default App
