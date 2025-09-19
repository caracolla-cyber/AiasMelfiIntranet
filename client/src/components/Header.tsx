import logoUrl from "@assets/logo_1758313707361.webp";

export default function Header() {
  return (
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
  );
}