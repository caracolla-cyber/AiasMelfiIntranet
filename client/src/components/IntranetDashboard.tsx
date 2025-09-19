import Header from "./Header";
import NavigationCard from "./NavigationCard";
import protoIconUrl from "@assets/proto_1758313931792.png";
import hrIconUrl from "@assets/generated_images/HR_employee_icon_bcfba1e9.png";

export default function IntranetDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Portale Aziendale
          </h1>
          <p className="text-muted-foreground text-lg">
            Accedi ai servizi e alle risorse aziendali di AiasMelfi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <NavigationCard
            title="Protocollo"
            href="http://proto.aiasmelfi.it"
            icon={protoIconUrl}
            iconAlt="Icona Protocollo - Gestione documenti"
          />
          
          <NavigationCard
            title="Dipendente/Collaboratore"
            href="https://hr.aiasmelfi.it"
            icon={hrIconUrl}
            iconAlt="Icona Risorse Umane - Gestione dipendenti"
          />
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm">
            Per assistenza tecnica contatta l'amministratore di sistema
          </p>
        </div>
      </main>
    </div>
  );
}