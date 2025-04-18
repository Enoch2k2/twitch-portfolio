class Api::GamesController < ApplicationController
  before_action :authenticated_only
  before_action :get_game, only: [:show]

  def index
    render json: Game.all, status: 200
  end

  def show
    render json: @game, status: 200
  end

  private
    def get_game
      @game = Game.find_by_directory_name(params[:directory_name])
    end
end
