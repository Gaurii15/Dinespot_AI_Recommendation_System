import pandas as pd
import ast

# Load dataset
df = pd.read_csv("model/zomato_cleaned.csv")

# Convert string list to actual list
df["cuisines_type"] = df["cuisines_type"].apply(ast.literal_eval)

# Drop missing values
df = df.dropna(subset=["rate_(out_of_5)", "num_of_ratings"])

# Budget categorization
def budget_category(cost):
    if cost < 500:
        return "Low"
    elif cost < 1500:
        return "Medium"
    else:
        return "High"

df["budget_category"] = df["avg_cost_(two_people)"].apply(budget_category)

# Weighted rating formula
C = df["rate_(out_of_5)"].mean()
m = df["num_of_ratings"].quantile(0.75)

def weighted_rating(x, m=m, C=C):
    v = x["num_of_ratings"]
    R = x["rate_(out_of_5)"]
    return (v/(v+m) * R) + (m/(v+m) * C)

df["recommend_score"] = df.apply(weighted_rating, axis=1)


# 🔥 MAIN FUNCTION
def recommend_restaurants(cuisine=None, budget=None, area=None, top_n=10):

    filtered_df = df.copy()

    # ✅ Cuisine filter (more flexible)
    if cuisine:
        cuisine = cuisine.lower().strip()
        filtered_df = filtered_df[
            filtered_df["cuisines_type"].apply(
                lambda x: any(cuisine in c.lower() for c in x)
            )
        ]

    # ✅ Budget filter
    if budget:
        budget = budget.capitalize()
        filtered_df = filtered_df[
            filtered_df["budget_category"] == budget
        ]

    # ✅ Area filter (FIXED - handles mixed areas like "BTM, Koramangala")
    if area:
        area = area.lower().strip()
        filtered_df = filtered_df[
            filtered_df["area"].str.lower().str.contains(area, na=False)
        ]

    # 🔥 FALLBACK LOGIC (VERY IMPORTANT)
    if filtered_df.empty:
        filtered_df = df.copy()

    # Sort and get top results
    results = filtered_df.sort_values(
        by="recommend_score", ascending=False
    ).head(top_n)

    return results[[
        "restaurant_name",
        "rate_(out_of_5)",
        "avg_cost_(two_people)",
        "area",
        "cuisines_type"
    ]].to_dict(orient="records")