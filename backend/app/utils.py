import numpy as np

def precision_at_k(recommended, relevant, k=3):
    recommended_at_k = recommended[:k]
    hits = sum([1 for item in recommended_at_k if any(str(r) in item for r in relevant)])
    return hits / k

def recall_at_k(recommended, relevant, k=3):
    recommended_at_k = recommended[:k]
    hits = sum([1 for item in recommended_at_k if any(str(r) in item for r in relevant)])
    return hits / len(relevant) if relevant else 0

def ndcg_at_k(recommended, relevant, k=3):
    recommended_at_k = recommended[:k]
    dcg = sum([1/np.log2(idx+2) if any(str(r) in item for r in relevant) else 0
               for idx, item in enumerate(recommended_at_k)])
    idcg = sum([1/np.log2(idx+2) for idx in range(min(len(relevant), k))])
    return dcg / idcg if idcg > 0 else 0
