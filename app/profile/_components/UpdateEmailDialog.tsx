'use client';

import UpdateEmailForm from '@/app/profile/_components/forms/UpdateEmailForm';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { User } from '@/lib/better-auth/auth-client';
import { DialogDescription } from '@radix-ui/react-dialog';
import { ChevronRightIcon } from 'lucide-react';
import { useRef, useState } from 'react';

const UpdateEmailDialog = ({ user }: { user: User }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [newEmail, setNewEmail] = useState('');

  const handleSubmit = () => {
    formRef.current?.dispatchEvent(
      new Event('submit', { cancelable: true, bubbles: true })
    );
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setIsSubmitted(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button type="button" variant="link">
          Change Email
          <ChevronRightIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{!isSubmitted ? 'Update Email' : 'Success'}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {isSubmitted && 'Please confirm your new email address'}
          </DialogDescription>
        </DialogHeader>
        {!isSubmitted ? (
          <UpdateEmailForm
            ref={formRef}
            user={user}
            showSubmitButton={false}
            onSubmit={() => setIsSubmitting(true)}
            onSuccess={(email) => {
              setIsSubmitting(false);
              setIsSubmitted(true);
              setNewEmail(email);
            }}
            onError={() => setIsSubmitting(false)}
          />
        ) : (
          <p className="text-center">{newEmail}</p>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              {isSubmitted ? 'Close' : 'Cancel'}
            </Button>
          </DialogClose>
          {!isSubmitted && (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              Update
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateEmailDialog;
