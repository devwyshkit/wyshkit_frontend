import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const TargetsTargets = () => {
  return (
    <div className="container mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Targets Targets</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Welcome to the Targets Targets page.
          </p>
          <Button className="mt-4">
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TargetsTargets;