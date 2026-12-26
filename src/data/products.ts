import { CameraProps } from "@react-three/fiber";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  color: string;
  accent: string;
  image: string;
  model: string;
  cameraProps?: CameraProps, 
  attribution: {
    title: string;
    sourceUrl: string;
    author: string;
    authorUrl: string;
    license: string;
    licenseUrl: string;
  };
};

export const products: Product[] = [
  {
    id: 1,
    name: "Micro Duck",
    category: "Companion",
    price: "$1,180",
    color: "#b6c5bd",
    accent: "#4e6258",
    image: "/thumbnails/microduck.png",
    model: "/models/microduck/scene.gltf",
    cameraProps: { fov: 75, position: [30, 30, 30], up: [0, 10, 0] },
    attribution: {
      title: "Microduck",
      sourceUrl:
        "https://sketchfab.com/3d-models/microdino-custom-microduck-redesign-ebb921c68dce4d7ba8f98aef3d56eb13",
      author: "william.rodrigo",
      authorUrl: "https://sketchfab.com/william.rodrigo",
      license: "CC-BY-4.0",
      licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: 2,
    name: "Night Runner",
    category: "Footwear",
    price: "$240",
    color: "#e7a77c",
    accent: "#9a5d3d",
    image: "/thumbnails/black-sneakers.png",
    model: "/models/black_sneakers/scene.gltf",
    attribution: {
      title: "Black Sneakers",
      sourceUrl:
        "https://sketchfab.com/3d-models/black-sneakers-6cf710287b5340889834dab4b45d4860",
      author: "offlinebabe",
      authorUrl: "https://sketchfab.com/offlinebabe",
      license: "CC-BY-4.0",
      licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: 3,
    name: "Silvia S15",
    category: "Automotive",
    price: "$78,000",
    color: "#f1c96a",
    accent: "#987a31",
    image: "/thumbnails/nissan-silvia.png",
    model: "/models/nissan_silvia_s15_custom/scene.gltf",
    attribution: {
      title: "Nissan Silvia S15 Custom",
      sourceUrl:
        "https://sketchfab.com/3d-models/nissan-silvia-s15-custom-96beb139eafc4ff39954328fd996264c",
      author: "blakebella",
      authorUrl: "https://sketchfab.com/blake2theback",
      license: "CC-BY-NC-ND-4.0",
      licenseUrl: "http://creativecommons.org/licenses/by-nc-nd/4.0/",
    },
  },
  // {
  //   id: 4,
  //   name: "Spyder R",
  //   category: "Motorcycle",
  //   price: "$42,500",
  //   color: "#aab6c8",
  //   accent: "#59677a",
  //   image: "/thumbnails/spy-hypersport.png",
  //   model: "/models/spy-hypersport/scene.gltf",
  //   attribution: {
  //     title: "SPY-HYPERSPORT",
  //     sourceUrl:
  //       "https://sketchfab.com/3d-models/spy-hypersport-158b48d550144451a59731720f63650a",
  //     author: "Amvall",
  //     authorUrl: "https://sketchfab.com/Amvall.Vall",
  //     license: "CC-BY-4.0",
  //     licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  //   },
  // },
  {
    id: 5,
    name: "Duck Plush",
    category: "Collectible",
    price: "$95",
    color: "#e7c8a4",
    accent: "#b08e68",
    image: "/thumbnails/duck-plush.png",
    model: "/models/duck_plush/scene.gltf",
    attribution: {
      title: "Duck Plush",
      sourceUrl:
        "https://sketchfab.com/3d-models/duck-plush-886b9a0dfbc34cf2bea40cfb724457a6",
      author: "SunnyBuns",
      authorUrl: "https://sketchfab.com/SunnyBuns",
      license: "CC-BY-4.0",
      licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: 6,
    name: "Fire Extinguisher",
    category: "Utility",
    price: "$180",
    color: "#c96a58",
    accent: "#74352e",
    image: "/thumbnails/fire-extinguisher.png",
    model: "/models/fire_extinguisher/scene.gltf",
    attribution: {
      title: "Fire Extinguisher",
      sourceUrl:
        "https://sketchfab.com/3d-models/fire-extinguisher-5676b179b3b744c0aaae53a3dcea2300",
      author: "Loïc",
      authorUrl: "https://sketchfab.com/loichuet1",
      license: "CC-BY-4.0",
      licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: 7,
    name: "Bath Duck",
    category: "Khronos Sample",
    price: "Free",
    color: "#f1c96a",
    accent: "#987a31",
    image: "/thumbnails/duck.png",
    model:
      "/models/KhronosGroup glTF-Sample-Assets main Models-Duck_glTF-Draco/Duck.gltf",
    attribution: {
      title: "Duck",
      sourceUrl:
        "https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Duck",
      author: "Sony",
      authorUrl: "https://www.khronos.org/",
      license: "SCEA Shared Source License 1.0",
      licenseUrl:
        "https://github.com/KhronosGroup/glTF-Sample-Assets/blob/main/LICENSES/SCEA.txt",
    },
  },
];
