class Api::SessionsController < ApplicationController
  before_action :authenticated_only, only: :logout
  before_action :unauthenticated_only, only: :create

  def show
    if is_logged_in?
      render json: current_user, status: 200
    else
      render json: {}, status: 204
    end
  end

  def create
    user = User.find_by_username(user_params[:username])
    if user && user.authenticate(user_params[:password])
      session[:user_id] = user.id
      render json: user, status: 200
    else
      render json: {error: "Username or Password didn't match"}, status: 422
    end
  end

  def logout
    session.delete(:user_id)
    render json: {}, status: 204
  end

  private
  
  def user_params
    params.permit(:username, :password)
  end
end
