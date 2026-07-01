import Board from "./components/Board";

export default function App() {

  return (

    <div className="min-h-screen bg-gray-200 p-10">

      <h1 className="text-4xl font-bold text-center mb-8">
        Interactive Task Management Board
      </h1>

      <Board/>

    </div>

  );

}