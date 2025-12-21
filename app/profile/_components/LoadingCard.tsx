import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Loader2Icon } from 'lucide-react';

const LoadingCard = ({ className }: { className?: string }) => {
  return (
    <Card>
      <CardContent
        className={cn('flex items-center justify-center py-6', className)}
      >
        <Loader2Icon className="size-8 animate-spin text-muted-foreground" />
      </CardContent>
    </Card>
  );
};

export default LoadingCard;
