interface NavigationCardProps {
  title: string;
  href: string;
  icon: string;
  iconAlt: string;
}

export default function NavigationCard({ title, href, icon, iconAlt }: NavigationCardProps) {
  const handleClick = () => {
    console.log(`Navigating to ${title}: ${href}`);
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-card border border-card-border rounded-lg p-8 hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center space-y-4 group"
      data-testid={`card-${title.toLowerCase().replace(/[\/\s]/g, '-')}`}
    >
      <div className="flex-shrink-0">
        <img 
          src={icon} 
          alt={iconAlt}
          className="h-16 w-16 object-contain group-hover:scale-105 transition-transform duration-200"
          data-testid={`img-icon-${title.toLowerCase().replace(/[\/\s]/g, '-')}`}
        />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200">
          {title}
        </h2>
        <p className="text-muted-foreground text-sm mt-2">
          Clicca per accedere
        </p>
      </div>
    </div>
  );
}