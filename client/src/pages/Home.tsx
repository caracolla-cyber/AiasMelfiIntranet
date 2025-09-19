import logoUrl from "@assets/logo_1758313707361.webp";
import protoIconUrl from "@assets/proto_1758313931792.png";
import hrIconUrl from "@assets/generated_images/HR_employee_icon_bcfba1e9.png";

export default function Home() {
  const handleNavigate = (title: string, href: string) => {
    console.log(`Navigating to ${title}: ${href}`);
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-card-border">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-center">
            <img 
              src={logoUrl} 
              alt="AiasMelfi - Associazione Italiana Assistenza Spastici" 
              className="h-20 w-auto object-contain"
              data-testid="img-company-logo"
            />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Portale Aziendale
          </h1>
          <p className="text-muted-foreground text-lg">
            Accedi ai servizi e alle risorse aziendali di AiasMelfi
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Dipendente/Collaboratore Card */}
          <div 
            onClick={() => handleNavigate("Dipendente/Collaboratore", "https://hr.aiasmelfi.it")}
            className="bg-card border border-card-border rounded-lg p-8 hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center space-y-4 group"
            data-testid="card-dipendente-collaboratore"
          >
            <div className="flex-shrink-0">
              <img 
                src={hrIconUrl} 
                alt="Icona Risorse Umane - Gestione dipendenti"
                className="h-16 w-16 object-contain group-hover:scale-105 transition-transform duration-200"
                data-testid="img-icon-dipendente-collaboratore"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200">
                Dipendente/Collaboratore
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Clicca per accedere
              </p>
            </div>
          </div>
          
          {/* Protocollo Card */}
          <div 
            onClick={() => handleNavigate("Protocollo", "http://proto.aiasmelfi.it")}
            className="bg-card border border-card-border rounded-lg p-8 hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center space-y-4 group"
            data-testid="card-protocollo"
          >
            <div className="flex-shrink-0">
              <img 
                src={protoIconUrl} 
                alt="Icona Protocollo - Gestione documenti"
                className="h-16 w-16 object-contain group-hover:scale-105 transition-transform duration-200"
                data-testid="img-icon-protocollo"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200">
                Protocollo
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Clicca per accedere
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}