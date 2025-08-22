"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Movie } from "./_component/page";
import { useState } from "react";
import { Card } from "@/components/ui/card";

const Page = () => {
  const [movies, setMovies] = useState([]);
  const [input, setInput] = useState({
    name: "",
    url: "",
    tier: "",
  });
  const tiers = ["S", "A", "B", "C", "D"];

  const addMovie = () => {
    setMovies([
      ...movies,
      { name: input.name, url: input.url, tier: input.tier, id: Date.now() },
    ]);
    setInput({ name: "", url: "", tier: "" });
    console.log(movies);
  };
  const handle = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      setInput({ ...input, name: value });
    }
    if (name === "url") {
      setInput({ ...input, url: value });
    }
    if (name === "tier") {
      setInput({ ...input, tier: value });
    }
  };
  const Delete = (movieId) => {
    const lastMovie = movies.filter((movie) => {
      return movie.id !== movieId;
    });
    setMovies(lastMovie);
  };
  return (
    <div className="bg-blue-100 ">
      <div>
        <div className="fle-col gap-[10px] ml-[900px]">
          <div className="text-3xl">Movie Tier List</div>
          <div className="flex gap-[15px]">
            <Input
              className="w-[170px]"
              placeholder="Movie Name"
              value={input.name}
              onChange={(e) => {
                handle(e);
              }}
              name="name"
            ></Input>
            <Input
              className="w-[170px]"
              placeholder="Image url"
              value={input.url}
              onChange={(e) => {
                handle(e);
              }}
              name="url"
            ></Input>
            <select
              name="tier"
              onChange={(e) => {
                handle(e);
              }}
            >
              <option value="S">S</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
            <Button onClick={addMovie}>Add</Button>
          </div>
        </div>

        <div>
          {tiers.map((tier, index) => {
            return (
              <div key={index} className="flex gap-[100px] ">
                <div className="flex gap-[200px] text-5xl">{tier}</div>
                <div className="flex gap-[100px]">
                  {movies
                    .filter((movie) => {
                      return movie.tier === tier;
                    })
                    .map((movie, index) => {
                      return (
                        <Card
                          key={index}
                          className="w-[180px] h-[300px] bg-indigo-300"
                        >
                          <div>
                            <img
                              className=" w-[180px] h-[200px]"
                              src={movie.url}
                            />
                            <div className="border rounded bg-indigo-450 w-[80px] ml-[10px] mr-[10px]">
                              {movie.name}
                            </div>
                            <div className="justify-center">
                              <Button onClick={() => [Delete(movie.id)]}>
                                Delete
                              </Button>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Page;
