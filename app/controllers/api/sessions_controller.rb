class Api::SessionsController < ApplicationController

  def create

  end

  def logout
    session.delete(:user_id)
    render json: {}, status: 204
  end
end
