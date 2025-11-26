export function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-gray-600">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Coffee Shop. Desenvolvido para fins acadêmicos.
          </p>
          <p className="text-xs mt-2 text-gray-500">
            Projeto Integrador VI - 6º Período
          </p>
        </div>
      </div>
    </footer>
  );
}
