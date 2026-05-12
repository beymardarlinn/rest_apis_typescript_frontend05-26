import type { Product } from "../types"

type ProductFormProps = {
    product?: Product  //puede o no recibir un producto, por eso el signo de interrogacion
}

export default function ProductForm({ product }: ProductFormProps) {
  return (
    <>
        <div className="mb-4">
                <label
                    className="text-gray-800"
                    htmlFor="name"
                >Nombre Producto:</label>
                <input 
                    id="name"
                    type="text"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    name="name"
                    placeholder="name the product"
                    defaultValue={product?.name}
                />
        </div>
        <div className="mb-4">
                <label
                    className="text-gray-800"
                    htmlFor="price"
                >Precio:</label>
                <input 
                    id="price"
                    type="number"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    name="price"
                    placeholder="price the product"
                    defaultValue={product?.price}
                />
        </div>
    </>
  )
}
