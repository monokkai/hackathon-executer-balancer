export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        Welcome to Executor Balancer Platform
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        A modern platform for managing and balancing executors with high availability and scalability.
      </p>
      
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[
          {
            title: 'User Management',
            description: 'Manage users, roles, and permissions with ease.'
          },
          {
            title: 'Task Distribution',
            description: 'Efficiently distribute tasks across available executors.'
          },
          {
            title: 'Real-time Monitoring',
            description: 'Monitor system health and performance in real-time.'
          }
        ].map((feature, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
