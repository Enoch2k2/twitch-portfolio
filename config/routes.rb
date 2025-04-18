Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")
  # root "posts#index"
  namespace :api do

    # static routes
    get "welcome", to: "static#welcome"
    get "goodbye", to: "static#goodbye"
    
    # authentication routes
    post "signup", to: "users#create"
    post "login", to: "sessions#create"
    get "current_user", to: "sessions#show"
    delete "logout", to: "sessions#logout"
    
    # games routes
    get "/games", to: "games#index"
    get "/games/:directory_name", to: "games#show"

  end

  root "application#welcome"
end
