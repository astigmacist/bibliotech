import { VRScene } from "./VRScene";

export default function VRHallPage() {
  return (
    <div className="grid gap-6">
      <section>
        <p className="text-sm font-black uppercase text-solar">VR/AR Education Hall</p>
        <h1 className="mt-2 text-4xl font-black">Интерактивная 3D-среда и виртуальные экскурсии</h1>
      </section>
      <VRScene />
    </div>
  );
}
