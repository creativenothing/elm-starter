module Main exposing (main)

import Browser
import Html exposing (Html, div, h1, text)
import Html.Attributes exposing (class)


type alias Flags =
    { initialMessage : String }


type alias Model =
    { message : String }


type Msg
    = NoOp


main : Program Flags Model Msg
main =
    Browser.document
        { init = init
        , update = update
        , subscriptions = subscriptions
        , view = view
        }


init : Flags -> ( Model, Cmd Msg )
init flags =
    ( { message = flags.initialMessage }, Cmd.none )


update : Msg -> Model -> ( Model, Cmd Msg )
update msg model =
    case msg of
        NoOp ->
            ( model, Cmd.none )


subscriptions : Model -> Sub Msg
subscriptions model =
    Sub.none


view : Model -> Browser.Document Msg
view model =
    { title = "prices"
    , body =
        [ div [ class "min-h-screen flex items-center justify-center bg-base-200" ]
            [ h1 [ class "text-3xl font-bold text-base-content" ]
                [ text model.message ]
            ]
        ]
    }
