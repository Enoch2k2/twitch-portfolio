class Api::UsersController < ApplicationController
  before_action :unauthenticated_only

  def create
    user = User.new(user_params)
    if user.save
      session[:user_id] = user.id
      render json: user, status: 201
    else
      render json: {error: user.errors.full_messages}, status: 422
    end
  end

  private
    def user_params
      params.permit(:username, :password)
    end
end
