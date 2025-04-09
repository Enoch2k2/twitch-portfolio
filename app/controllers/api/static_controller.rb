class Api::StaticController < ApplicationController

  def welcome
    session["test"] = "test"
    render json: { message: "Hello World" }, status: 200
  end

  def goodbye
    render json: {data: session["test"]}, status: 200
  end
end
