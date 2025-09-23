import RecommendationForm from '@/components/recommendation-form';

export default function RecommendationsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Recomendações com IA</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Nos diga o que você tem visto e o que gosta, e nossa IA encontrará as melhores ofertas para você.
        </p>
      </div>
      <RecommendationForm />
    </div>
  );
}
