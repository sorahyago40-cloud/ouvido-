"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getRecommendations, type RecommendationState } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Lightbulb } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? "Buscando Recomendações..." : "Obter Recomendações"}
    </Button>
  );
}

export default function RecommendationForm() {
  const initialState: RecommendationState = { recommendations: [], message: "" };
  const [state, dispatch] = useFormState(getRecommendations, initialState);

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <form action={dispatch}>
          <CardHeader>
            <CardTitle>Encontre sua oferta ideal</CardTitle>
            <CardDescription>
                Exemplos: "smartphones, notebooks" para histórico e "tecnologia, fotografia" para preferências.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="browsingHistory">Histórico de Navegação</Label>
              <Textarea
                id="browsingHistory"
                name="browsingHistory"
                placeholder="Itens que você viu recentemente (separados por vírgula)"
                required
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPreferences">Suas Preferências</Label>
              <Textarea
                id="userPreferences"
                name="userPreferences"
                placeholder="Seus interesses e gostos (separados por vírgula)"
                required
                rows={3}
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {(state.recommendations.length > 0 || state.message) && (
        <Card>
          <CardHeader>
            <CardTitle>Resultados</CardTitle>
          </CardHeader>
          <CardContent>
            {state.message && <p className="text-muted-foreground">{state.message}</p>}
            {state.recommendations.length > 0 && (
              <ul className="space-y-2">
                {state.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-center gap-2 p-3 bg-secondary/50 rounded-md">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    <span className="font-medium">{rec}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
