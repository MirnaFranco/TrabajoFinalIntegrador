export type Note = {
  id: string;
  title: string;
  description: string;
  image: string | null;  // URI de la foto
  createdAt: string;     // Fecha de creación
  updatedAt: string;     // Última actualización
};