class Api::StaticController < ApplicationController

  def welcome
    render json: { message: "Hello World" }, status: 200
  end
end
