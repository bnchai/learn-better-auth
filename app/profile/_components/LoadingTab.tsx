import { Card, CardContent } from '@/components/ui/card';
import { Loader2Icon } from 'lucide-react';

const LoadingTab = () => {
  return (
    <Card>
      <CardContent className="flex items-center justify-center min-h-[50vh]">
        <Loader2Icon className="size-8 animate-spin text-muted-foreground" />
      </CardContent>
    </Card>
  );
};

export default LoadingTab;
