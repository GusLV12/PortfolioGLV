// Nombre visible → archivo en public/dev. Lo que no tiene logo se muestra solo con texto.
const ICONS: Record<string, string> = {
  '.NET 10': 'dotnet',
  'ASP.NET Core': 'dotnet',
  'ASP.NET Core MVC': 'dotnet',
  'EF Core': 'dotnet',
  'C#': 'csharp',
  'C++': 'cplusplus',
  Android: 'android',
  AWS: 'aws',
  Azure: 'azure',
  CSS: 'css',
  Django: 'django',
  'Django REST': 'django',
  Docker: 'docker',
  Flask: 'flask',
  Git: 'git',
  GitLab: 'gitlab',
  'Google Cloud': 'googlecloud',
  HTML: 'html',
  JavaScript: 'javascript',
  'Jetpack Compose': 'compose',
  Kotlin: 'kotlin',
  Linux: 'linux',
  MongoDB: 'mongodb',
  'Next.js': 'nextjs',
  'Node.js': 'nodejs',
  PostgreSQL: 'postgresql',
  Python: 'python',
  PyTorch: 'pytorch',
  React: 'react',
  'scikit-learn': 'scikitlearn',
  'Socket.IO': 'socketio',
  'SQL Server': 'sqlserver',
  Svelte: 'svelte',
  TypeScript: 'typescript',
  Vue: 'vue',
  Windows: 'windows',
}

// Logos negros: se invierten en el tema oscuro
const INVERT = new Set(['nextjs', 'flask', 'socketio', 'aws'])

export const techIcon = (name: string) => {
  const file = ICONS[name]
  return file && { src: `/dev/${file}.svg`, invert: INVERT.has(file) }
}
