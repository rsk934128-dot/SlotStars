'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getRecommendedGames } from '@/actions/recommend-games';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2, Lightbulb } from 'lucide-react';
import { Label } from './ui/label';

const initialState = {
  message: null,
  errors: null,
  recommendedThemes: [],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={pending}>
      {pending ? 'Thinking...' : <> <Wand2 className="mr-2 h-4 w-4" /> Get Recommendations </>}
    </Button>
  );
}

export function GameRecommender() {
  const [state, formAction] = useActionState(getRecommendedGames, initialState as any);

  return (
    <Card className="bg-card/50 h-full">
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-primary" /> AI Suggestions
          </CardTitle>
          <CardDescription>
            Tell us what you like, and our AI will suggest new themes for you to try!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="history">Your Play History</Label>
            <Textarea
              id="history"
              name="history"
              placeholder="e.g., 'I mostly play games with treasure hunts and Egyptian themes. I also enjoy classic fruit slots.'"
              required
              className="min-h-[100px]"
            />
            {state.errors?.history && <p className="text-sm font-medium text-destructive">{state.errors.history[0]}</p>}
          </div>
          {state.recommendedThemes && state.recommendedThemes.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 text-primary">Recommended For You:</h4>
              <ul className="list-disc list-inside bg-muted/50 p-3 rounded-md space-y-1">
                {state.recommendedThemes.map((theme: string, index: number) => (
                  <li key={index}>{theme}</li>
                ))}
              </ul>
            </div>
          )}
          {state.message && state.message !== 'Success!' && <p className="text-sm font-medium text-destructive">{state.message}</p>}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
