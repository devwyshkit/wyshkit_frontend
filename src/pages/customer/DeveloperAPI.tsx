import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Database, Zap, Shield, BookOpen, ExternalLink } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Developer API Documentation Page
export default function DeveloperAPI() {
  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/api/v1/products",
      description: "Get product listings with filters",
      auth: "API Key"
    },
    {
      method: "POST", 
      endpoint: "/api/v1/orders",
      description: "Create a new order",
      auth: "OAuth 2.0"
    },
    {
      method: "GET",
      endpoint: "/api/v1/vendors",
      description: "List all vendors",
      auth: "API Key"
    }
  ];

  const features = [
    {
      icon: Database,
      title: "RESTful APIs",
      description: "Clean, predictable REST APIs with comprehensive documentation"
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description: "WebSocket support for real-time order tracking and notifications"
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "OAuth 2.0 and API key authentication with rate limiting"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Code className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Wyshkit Developer API</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Build powerful integrations with our comprehensive REST API
        </p>
        <div className="flex justify-center gap-4">
          <Button>
            <BookOpen className="h-4 w-4 mr-2" />
            View Documentation
          </Button>
          <Button variant="outline">
            <ExternalLink className="h-4 w-4 mr-2" />
            Get API Key
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {features?.map((feature, index) => (
          <Card key={index} className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="endpoints" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="endpoints">API Endpoints</TabsTrigger>
          <TabsTrigger value="authentication">Authentication</TabsTrigger>
          <TabsTrigger value="examples">Code Examples</TabsTrigger>
        </TabsList>
        
        <TabsContent value="endpoints" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Available Endpoints</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiEndpoints?.map((endpoint, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant={endpoint.method === 'GET' ? 'secondary' : 'default'}>
                          {endpoint.method}
                        </Badge>
                        <code className="text-sm font-mono">{endpoint.endpoint}</code>
                      </div>
                      <p className="text-sm text-muted-foreground">{endpoint.description}</p>
                    </div>
                    <Badge variant="outline">{endpoint.auth}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="authentication">
          <Card>
            <CardHeader>
              <CardTitle>Authentication Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">API Key Authentication</h3>
                <p className="text-muted-foreground mb-2">Include your API key in the request header:</p>
                <code className="block p-4 bg-muted rounded-lg text-sm">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">OAuth 2.0</h3>
                <p className="text-muted-foreground mb-2">For user-specific actions, use OAuth 2.0:</p>
                <code className="block p-4 bg-muted rounded-lg text-sm">
                  Authorization: Bearer ACCESS_TOKEN
                </code>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples">
          <Card>
            <CardHeader>
              <CardTitle>Code Examples</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Fetch Products (JavaScript)</h3>
                  <code className="block p-4 bg-muted rounded-lg text-sm whitespace-pre-wrap">
{`fetch('https://api.wyshkit.com/v1/products', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));`}
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}