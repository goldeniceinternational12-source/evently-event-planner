
export const categories = [
  {
    id: "birthday",
    name: "Birthday",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: "meeting",
    name: "Meeting",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "wedding",
    name: "Wedding",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "work",
    name: "Work",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: "personal",
    name: "Personal",
    color: "bg-green-100 text-green-700",
  },
  {
    id: "other",
    name: "Other",
    color: "bg-gray-100 text-gray-700",
  },
];

export const getCategory = (categoryId) => {
  return (
    categories.find((category) => category.id === categoryId) ||
    categories[categories.length - 1]
  );
};
