
const CardOne = ({ data }) => {
  return (
    <div className="flex flex-wrap justify-center gap-5 mt-10">

      <div className="bg-blue-600 text-white px-8 py-4 w-full sm:w-[45%] lg:w-[22%] rounded-xl hover:scale-105 transition-all shadow-xl">
        <h1 className="text-2xl font-semibold">
          {data.taskCounts.newTask}
        </h1>
        <h3 className="text-xl font-bold">New Task</h3>
      </div>

      <div className="bg-lime-600 text-white px-8 py-4 w-full sm:w-[45%] lg:w-[22%] rounded-xl hover:scale-105 transition-all shadow-xl">
        <h1 className="text-2xl font-semibold">
          {data.taskCounts.completed}
        </h1>
        <h3 className="text-xl font-bold">Completed Task</h3>
      </div>

      <div className="bg-cyan-500 text-white px-8 py-4 w-full sm:w-[45%] lg:w-[22%] rounded-xl hover:scale-105 transition-all shadow-xl">
        <h1 className="text-2xl font-semibold">
          {data.taskCounts.active}
        </h1>
        <h3 className="text-xl font-bold">Accepted Task</h3>
      </div>

      <div className="bg-violet-500 text-white px-8 py-4 w-full sm:w-[45%] lg:w-[22%] rounded-xl hover:scale-105 transition-all shadow-xl">
        <h1 className="text-2xl font-semibold">
          {data.taskCounts.failed}
        </h1>
        <h3 className="text-xl font-bold">Failed Task</h3>
      </div>

    </div>
  );
};

export default CardOne;