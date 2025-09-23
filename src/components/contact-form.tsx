"use client";

import { useFormState, useFormStatus } from "react-dom";
import { sendContactMessage, type ContactFormState } from "@/lib/actions";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? "Enviando..." : "Enviar Mensagem"}
    </Button>
  );
}

export default function ContactForm() {
  const initialState: ContactFormState = { message: "", errors: {} };
  const [state, dispatch] = useFormState(sendContactMessage, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          title: "Erro no formulário",
          description: state.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Sucesso!",
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <Card className="shadow-lg bg-card border border-border/50">
        <CardHeader>
            <CardTitle>Formulário de Contato</CardTitle>
        </CardHeader>
        <form action={dispatch}>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input id="name" name="name" placeholder="Seu nome completo" required className="bg-background" />
                    {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="seu.email@exemplo.com" required className="bg-background"/>
                    {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea id="message" name="message" placeholder="Escreva sua dúvida ou mensagem aqui..." required minLength={10} rows={5} className="bg-background"/>
                    {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message[0]}</p>}
                </div>
            </CardContent>
            <CardFooter>
                <SubmitButton />
            </CardFooter>
        </form>
    </Card>
  );
}
