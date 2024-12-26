import Image from "next/image";

const ImageSlider = ({ images, setMainImage }) => {
  return (
    <div className="flex gap-2 mt-8 overflow-x-auto items-center justify-center">
      {images.map((image, index) => (
        <div
          key={index}
          onClick={() => setMainImage(image)}
          className="relative w-16 h-16 cursor-pointer hover:opacity-75"
        >
          <Image
            src={image}
            alt={`Product ${index}`}
            fill
            sizes="64px"
            unoptimized={true}
            className="object-cover bg-gray-100 border border-gray-300 rounded"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageSlider;
